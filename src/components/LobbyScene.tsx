import React from 'react';
import { Volume2 } from 'lucide-react';
import {
  AppLanguage,
  GuestAppearance,
  GuestArchetype,
  GuestExpression,
  PresentedDocument,
  ScenarioStepRole,
  StaffLineDisplay,
} from '../types/game';
import { GuestPixelSprite } from './PixelSprites';
import { FuriganaText } from './FuriganaText';
import { stripFurigana } from '../utils/furigana';
import { cleanEmbeddedJapaneseTerms, pickLocalizedPrimary } from '../utils/i18n';

interface LobbySceneProps {
  language?: AppLanguage;
  guestName: string;
  scenarioTitleJa: string;
  scenarioTitleEn?: string;
  scenarioTitleId: string;
  archetype: GuestArchetype;
  appearance?: GuestAppearance;
  expression: GuestExpression;
  waitFor: 'dialogue' | 'pms';
  stepRole?: ScenarioStepRole;
  handsOverDocument?: boolean;
  document: PresentedDocument;
  staffLine: StaffLineDisplay | null;
  showFurigana: boolean;
  showTranslation: boolean;
  pmsActionNeeded: boolean;
  onOpenPms: () => void;
  onInspectDocument: () => void;
  onRingBell: () => void;
  onSpeakStaff: (plainText: string) => void;
}

interface StaffCounterBarProps {
  language?: AppLanguage;
  staffLine: StaffLineDisplay | null;
  showFurigana: boolean;
  showTranslation: boolean;
  onSpeakStaff: (plainText: string) => void;
}

export const LobbyScene: React.FC<LobbySceneProps> = ({
  language = 'ja',
  guestName,
  scenarioTitleJa,
  scenarioTitleEn,
  scenarioTitleId,
  archetype,
  appearance,
  expression,
  waitFor,
  stepRole,
  showFurigana,
  showTranslation,
}) => {
  const isEn = language === 'en';
  const primaryTitle = pickLocalizedPrimary(
    language,
    scenarioTitleJa,
    scenarioTitleEn,
    scenarioTitleId,
    'Guest Service'
  );

  return (
    <div className="relative w-full h-full min-h-0 overflow-hidden bg-gradient-to-b from-[#2a1d17] via-[#3c281d] to-[#261912] flex flex-col justify-end select-none">
      {/* Lobby Wall Decor: Wood Paneling & Warm Lamps */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Horizontal wood wainscot */}
        <div className="absolute inset-x-0 top-0 h-[62%] bg-[#322119] border-b-4 border-[#1e120d]" />
        {/* Warm pendant lamp glow */}
        <div className="absolute left-[18%] top-0 w-24 h-24 bg-amber-400/10 blur-xl rounded-full" />
        <div className="absolute right-[26%] top-0 w-24 h-24 bg-amber-400/10 blur-xl rounded-full" />
      </div>

      {/* Top Row: Compact Stacked Scenario Badges Left on Mobile, Horizontal on Desktop (top-right free for TaskMemo [+]) */}
      <div className="absolute inset-x-0 top-0 z-[15] px-2 pt-2 sm:px-3 lg:px-4 lg:pt-3 pr-11 sm:pr-12 flex items-start justify-between gap-2 pointer-events-none">
        <div className="flex flex-col items-start gap-1 max-w-[140px] sm:max-w-[190px] lg:flex-row lg:flex-wrap lg:items-center lg:gap-2 lg:max-w-[calc(100%-356px)] xl:max-w-[360px] pointer-events-auto">
          <div className="bg-[#1b130f]/95 border border-[#5c4030] lg:border-2 px-1.5 py-0.5 sm:px-2 sm:py-1 lg:px-2.5 lg:py-1.5 max-w-full lg:max-w-xs">
            <div className="text-[10px] sm:text-[11px] lg:text-sm text-amber-200 leading-tight lg:leading-snug">
              {isEn ? (
                <span>{primaryTitle}</span>
              ) : (
                <FuriganaText text={scenarioTitleJa} showFurigana={showFurigana} />
              )}
            </div>
            {showTranslation && (
              <div className="text-[9px] sm:text-[10px] lg:text-[11px] text-amber-100/75 leading-tight mt-0.5">
                {scenarioTitleId}
              </div>
            )}
          </div>

          <div
            data-testid="turn-state-badge"
            className={`border lg:border-2 px-1.5 py-0.5 lg:px-2.5 lg:py-1.5 text-[9px] sm:text-[10px] lg:text-xs font-bold tracking-wide leading-tight whitespace-nowrap ${
              waitFor === 'pms'
                ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                : 'bg-amber-950/95 border-amber-400 text-amber-200'
            }`}
          >
            {isEn
              ? waitFor === 'pms'
                ? 'PMS Action Required'
                : stepRole === 'calculation'
                  ? 'Billing Explanation'
                  : stepRole === 'closing'
                    ? 'Handover & Closing'
                    : 'Awaiting Reply'
              : waitFor === 'pms'
                ? 'PMS端末操作待ち'
                : stepRole === 'calculation'
                  ? '料金案内'
                  : stepRole === 'closing'
                    ? 'お渡し・お見送り'
                    : '対話待ち'}
          </div>
        </div>

        {/* Center Hotel Crest Sign */}
        <div className="hidden xl:block xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:top-3 bg-[#16263a] border-2 border-[#d4a359] px-4 py-1.5 text-center shadow-md pointer-events-auto">
          <div className="font-pixel-header text-[10px] text-amber-200 tracking-widest whitespace-nowrap">
            {isEn ? 'ALPS HOTEL HAKUBA' : 'アルプスホテル白馬'}
          </div>
        </div>
      </div>

      {/* Center Stage: Guest Standing Behind Counter */}
      <div
        className={`relative z-10 flex-1 min-h-0 flex items-end justify-center pt-1 pb-0 ${
          appearance?.portraitSheet?.sheetUrl ? '-mb-1' : 'pb-0'
        }`}
      >
        <div className="h-full max-h-full flex flex-col items-center justify-end">
          <div className="h-full max-h-full animate-pixel-bob flex items-end justify-center">
            <GuestPixelSprite
              archetype={archetype}
              expression={expression}
              appearance={appearance}
              className={
                appearance?.portraitSheet?.sheetUrl
                  ? 'h-full max-h-[196px] sm:max-h-[224px] landscape:max-h-[124px] md:landscape:max-h-[136px] md:portrait:max-h-[256px] lg:max-h-[276px] lg:landscape:max-h-[276px] xl:max-h-[304px] aspect-square drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] object-cover object-bottom'
                  : 'h-full max-h-[188px] sm:max-h-[212px] landscape:max-h-[118px] md:landscape:max-h-[130px] md:portrait:max-h-[240px] lg:max-h-[256px] lg:landscape:max-h-[256px] xl:max-h-[280px] aspect-[8/9] drop-shadow-[0_6px_0_rgba(0,0,0,0.4)] object-contain object-bottom'
              }
            />
          </div>
          <span className="sr-only">{guestName}</span>
        </div>
      </div>
    </div>
  );
};

export const StaffCounterBar: React.FC<StaffCounterBarProps> = ({
  language = 'ja',
  staffLine,
  showFurigana,
  showTranslation,
  onSpeakStaff,
}) => {
  const isEn = language === 'en';
  const activeStaffPrimary = staffLine
    ? pickLocalizedPrimary(
        language,
        staffLine.ja,
        staffLine.en,
        staffLine.id,
        'Certainly, right away.'
      )
    : '';
  const primaryTextLength = isEn
    ? activeStaffPrimary.length
    : staffLine?.ja.length ?? 0;
  const useCompactText = showTranslation || primaryTextLength > 120;
  const useUltraCompactText =
    (showTranslation && primaryTextLength > 95) || primaryTextLength > 180;

  return (
    <div className="relative z-20 w-full bg-[#6d452c] border-t-4 border-[#9c6946] shadow-[inset_0_-6px_0_#462a19] px-2.5 sm:px-4 py-1.5 sm:py-2 landscape:py-1 md:landscape:py-1 lg:landscape:py-2 flex items-center justify-center shrink-0 box-border">
      {/* Centered Brown Horizontal Staff Dialogue Bar */}
      <div
        data-testid="staff-dialogue-bar"
        aria-live="polite"
        className="w-full max-w-6xl mx-auto min-w-0 bg-[#3b2516] border-2 border-[#8b5e3c] shadow-[inset_0_0_0_1px_#24160d,2px_2px_0_#0a0705] px-2.5 sm:px-3 py-1 min-h-[44px] sm:min-h-[48px] max-h-[64px] flex items-center justify-between gap-2.5 shrink-0 box-border"
      >
        <div className="min-w-0 flex-1 max-h-full overflow-y-auto no-scrollbar py-0.5">
          <div className="flex items-center gap-2 text-[9px] leading-none font-bold text-amber-300 tracking-wide mb-0.5">
            <span>{isEn ? 'Front Desk Staff' : 'フロント担当'}</span>
            {staffLine?.isSpeaking && (
              <span className="text-emerald-300 font-normal">
                {isEn ? '· Speaking...' : '· 発話中...'}
              </span>
            )}
          </div>

          {staffLine ? (
            <div className="min-w-0">
              <div
                className={`text-[#fef6e4] font-pixel-jp break-words ${
                  useUltraCompactText
                    ? 'text-[10px] leading-[1.14]'
                    : useCompactText
                      ? 'text-[11px] leading-[1.18]'
                      : 'text-[11px] sm:text-xs leading-[1.22]'
                }`}
              >
                {isEn ? (
                  <span>{activeStaffPrimary}</span>
                ) : (
                  <FuriganaText text={staffLine.ja} showFurigana={showFurigana} />
                )}
              </div>
              {showTranslation && (
                <div className="text-[10px] text-amber-200/85 leading-[1.15] mt-0.5 break-words">
                  {cleanEmbeddedJapaneseTerms(staffLine.id, language)}
                </div>
              )}
            </div>
          ) : (
            <div className="text-[11px] sm:text-xs text-amber-100/55 italic leading-tight truncate">
              {isEn
                ? 'Select a front-desk response below to speak with the guest...'
                : '下のフロント対応選択肢からお客様への返答を選んでください...'}
            </div>
          )}
        </div>

        {staffLine && (
          <button
            type="button"
            onClick={() =>
              onSpeakStaff(
                isEn ? activeStaffPrimary : stripFurigana(staffLine.ja)
              )
            }
            aria-label={isEn ? 'Replay staff audio' : 'スタッフ音声を再生'}
            title={isEn ? 'Replay staff audio' : 'スタッフ音声を再生'}
            className="pixel-btn bg-[#24322d] hover:bg-[#2f453e] text-emerald-200 p-1.5 shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

