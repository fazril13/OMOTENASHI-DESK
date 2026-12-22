import React from 'react';
import { SkipForward, Volume2 } from 'lucide-react';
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
import { cleanEmbeddedJapaneseTerms, pickLocalizedPrimary, t3 } from '../utils/i18n';

interface LobbySceneProps {
  language?: AppLanguage;
  guestName: string;
  scenarioTitleJa: string;
  scenarioTitleEn?: string;
  scenarioTitleId: string;
  scenarioTitlePlayId?: string;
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
  onSkipStaff?: () => void;
  isSkippingStaff?: boolean;
}

export const RECEPTIONIST_BG_URL =
  '/assets/aistudio/Resepsionist_Background_7c764ddf.png';

export const LobbyScene: React.FC<LobbySceneProps> = ({
  language = 'id',
  guestName,
  scenarioTitleJa,
  scenarioTitleEn,
  scenarioTitleId,
  scenarioTitlePlayId,
  archetype,
  appearance,
  expression,
  waitFor,
  stepRole,
  showFurigana,
  showTranslation,
}) => {
  const isJa = language === 'ja';
  const isId = language === 'id';
  const primaryTitle = pickLocalizedPrimary(
    language,
    scenarioTitleJa,
    scenarioTitleEn,
    scenarioTitleId,
    t3(language, 'Layanan Tamu', 'Guest Service', '接客対応'),
    scenarioTitlePlayId
  );

  return (
    <div className="relative w-full h-full min-h-0 overflow-hidden bg-[#2b1a11] flex flex-col justify-end select-none">
      {/* Layer 1: Full-Bleed Pixel Receptionist Backdrop (plant, lamp, warm wall, flowers/books, counter top) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={RECEPTIONIST_BG_URL}
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 top-0 w-full h-[244%] landscape:inset-0 landscape:h-full lg:landscape:inset-x-0 lg:landscape:bottom-auto lg:landscape:h-[244%] object-cover object-top landscape:object-[50%_18%] lg:landscape:object-top [image-rendering:pixelated]"
        />
        {/* Subtle top gradient scrim for top badges & Task Memo [+] readability */}
        <div className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[#160d09]/70 via-[#160d09]/22 to-transparent" />
        {/* Soft corner scrim behind top-left scenario & status badges */}
        <div className="absolute left-0 top-0 w-[52%] sm:w-[44%] lg:w-[34%] h-[74%] bg-[radial-gradient(ellipse_at_top_left,rgba(20,12,8,0.68)_0%,rgba(20,12,8,0.28)_55%,transparent_100%)]" />
        {/* Soft corner scrim behind top-right Task Memo [+] toggle */}
        <div className="absolute right-0 top-0 w-24 sm:w-28 h-20 bg-[radial-gradient(ellipse_at_top_right,rgba(20,12,8,0.72)_0%,transparent_75%)]" />
        {/* Warm bottom grounding scrim transitioning smoothly into the wooden counter bar */}
        <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#1a0f09]/65 via-[#1a0f09]/18 to-transparent" />
      </div>

      {/* Top Row: Compact Stacked Scenario Badges Left on Mobile, Horizontal on Desktop (top-right free for TaskMemo [+]) */}
      <div className="absolute inset-x-0 top-0 z-[15] px-2 pt-2 sm:px-3 lg:px-4 lg:pt-3 pr-11 sm:pr-12 flex items-start justify-between gap-2 pointer-events-none">
        <div className="flex flex-col items-start gap-1 max-w-[140px] sm:max-w-[190px] lg:flex-row lg:flex-wrap lg:items-center lg:gap-2 lg:max-w-[calc(100%-356px)] xl:max-w-[360px] pointer-events-auto">
          <div className="bg-[#160f0b]/92 backdrop-blur-[1px] border border-[#6e4c36] lg:border-2 px-1.5 py-0.5 sm:px-2 sm:py-1 lg:px-2.5 lg:py-1.5 max-w-full lg:max-w-xs shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
            <div className="text-[10px] sm:text-[11px] lg:text-sm text-amber-200 leading-tight lg:leading-snug drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)]">
              {isJa ? (
                <FuriganaText text={scenarioTitleJa} showFurigana={showFurigana} />
              ) : (
                <span>{primaryTitle}</span>
              )}
            </div>
            {!isId && showTranslation && (
              <div className="text-[9px] sm:text-[10px] lg:text-[11px] text-amber-100/80 leading-tight mt-0.5">
                {scenarioTitleId}
              </div>
            )}
          </div>

          <div
            data-testid="turn-state-badge"
            className={`border lg:border-2 px-1.5 py-0.5 lg:px-2.5 lg:py-1.5 text-[9px] sm:text-[10px] lg:text-xs font-bold tracking-wide leading-tight whitespace-nowrap shadow-[0_2px_8px_rgba(0,0,0,0.55)] ${
              waitFor === 'pms'
                ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                : 'bg-amber-950/95 border-amber-400 text-amber-200'
            }`}
          >
            {t3(
              language,
              waitFor === 'pms'
                ? 'Perlu Aksi PMS'
                : stepRole === 'calculation'
                  ? 'Penjelasan Tarif'
                  : stepRole === 'closing'
                    ? 'Serah Terima & Penutup'
                    : 'Menunggu Respons',
              waitFor === 'pms'
                ? 'PMS Action Required'
                : stepRole === 'calculation'
                  ? 'Billing Explanation'
                  : stepRole === 'closing'
                    ? 'Handover & Closing'
                    : 'Awaiting Reply',
              waitFor === 'pms'
                ? 'PMS端末操作待ち'
                : stepRole === 'calculation'
                  ? '料金案内'
                  : stepRole === 'closing'
                    ? 'お渡し・お見送り'
                    : '対話待ち'
            )}
          </div>
        </div>

        {/* Center Hotel Crest Sign */}
        <div className="hidden xl:block xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:top-3 bg-[#16263a]/95 border-2 border-[#d4a359] px-4 py-1.5 text-center shadow-[0_4px_12px_rgba(0,0,0,0.55)] pointer-events-auto">
          <div className="font-pixel-header text-[10px] text-amber-200 tracking-widest whitespace-nowrap">
            {isJa ? 'アルプスホテル白馬' : 'ALPS HOTEL HAKUBA'}
          </div>
        </div>
      </div>

      {/* Center Stage: Guest Standing Above Wooden Counter Edge (between lamp & flower/book shelf) */}
      <div
        className={`relative z-10 flex-1 min-h-0 flex items-end justify-center pt-1 xl:pt-11 pb-0 ${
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
                  ? 'h-full max-h-[196px] sm:max-h-[224px] landscape:max-h-[124px] md:landscape:max-h-[136px] md:portrait:max-h-[256px] lg:max-h-[276px] lg:landscape:max-h-[276px] xl:max-h-[280px] aspect-square drop-shadow-[0_6px_14px_rgba(0,0,0,0.72)] object-cover object-bottom'
                  : 'h-full max-h-[188px] sm:max-h-[212px] landscape:max-h-[118px] md:landscape:max-h-[130px] md:portrait:max-h-[240px] lg:max-h-[256px] lg:landscape:max-h-[256px] xl:max-h-[264px] aspect-[8/9] drop-shadow-[0_6px_0_rgba(0,0,0,0.45)] object-contain object-bottom'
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
  language = 'id',
  staffLine,
  showFurigana,
  showTranslation,
  onSpeakStaff,
  onSkipStaff,
  isSkippingStaff = false,
}) => {
  const isJa = language === 'ja';
  const isId = language === 'id';
  const activeStaffPrimary = staffLine
    ? pickLocalizedPrimary(
        language,
        staffLine.ja,
        staffLine.en,
        staffLine.id,
        t3(language, 'Baik, segera kami proses.', 'Certainly, right away.', 'かしこまりました。'),
        staffLine.playId
      )
    : '';
  const primaryTextLength = isJa
    ? staffLine?.ja.length ?? 0
    : activeStaffPrimary.length;
  const useCompactText = (!isId && showTranslation) || primaryTextLength > 120;
  const useUltraCompactText =
    (!isId && showTranslation && primaryTextLength > 95) || primaryTextLength > 180;

  return (
    <div className="relative z-20 w-full bg-gradient-to-b from-[#6e4226] via-[#5c361e] to-[#432615] border-t-4 border-[#b57a4a] shadow-[0_-4px_12px_rgba(0,0,0,0.45),inset_0_-6px_0_#311c10] px-2.5 sm:px-4 py-1.5 sm:py-2 landscape:py-1 md:landscape:py-1 lg:landscape:py-2 flex items-center justify-center shrink-0 box-border">
      {/* Centered Brown Horizontal Staff Dialogue Bar */}
      <div
        data-testid="staff-dialogue-bar"
        aria-live="polite"
        className="w-full max-w-6xl mx-auto min-w-0 bg-[#2b1a10]/94 border-2 border-[#94633e] shadow-[inset_0_0_0_1px_#1b1009,2px_2px_0_#0a0705] px-2.5 sm:px-3 py-1 min-h-[44px] sm:min-h-[48px] max-h-[64px] flex items-center justify-between gap-2.5 shrink-0 box-border"
      >
        <div className="min-w-0 flex-1 max-h-full overflow-y-auto no-scrollbar py-0.5">
          <div className="flex items-center gap-2 text-[9px] leading-none font-bold text-amber-300 tracking-wide mb-0.5">
            <span>
              {t3(language, 'Staf Resepsionis', 'Front Desk Staff', 'フロント担当')}
            </span>
            {staffLine?.isSpeaking && (
              <span className="text-emerald-300 font-normal">
                {t3(language, '· Berbicara...', '· Speaking...', '· 発話中...')}
              </span>
            )}
          </div>

          {staffLine ? (
            <div className="min-w-0">
              <div
                className={`text-[#fef6e4] break-words ${isJa ? 'font-pixel-jp' : ''} ${
                  useUltraCompactText
                    ? 'text-[10px] leading-[1.14]'
                    : useCompactText
                      ? 'text-[11px] leading-[1.18]'
                      : 'text-[11px] sm:text-xs leading-[1.22]'
                }`}
              >
                {isJa ? (
                  <FuriganaText text={staffLine.ja} showFurigana={showFurigana} />
                ) : (
                  <span>{activeStaffPrimary}</span>
                )}
              </div>
              {!isId && showTranslation && (
                <div className="text-[10px] text-amber-200/85 leading-[1.15] mt-0.5 break-words">
                  {cleanEmbeddedJapaneseTerms(staffLine.id, language)}
                </div>
              )}
            </div>
          ) : (
            <div className="text-[11px] sm:text-xs text-amber-100/55 italic leading-tight truncate">
              {t3(
                language,
                'Pilih salah satu respons resepsionis di bawah untuk berbicara dengan tamu...',
                'Select a front-desk response below to speak with the guest...',
                '下のフロント対応選択肢からお客様への返答を選んでください...'
              )}
            </div>
          )}
        </div>

        {staffLine && (
          <div className="flex items-center gap-1.5 shrink-0">
            {staffLine.isSpeaking && onSkipStaff && (
              <button
                type="button"
                data-testid="skip-staff-speaking-btn"
                onClick={onSkipStaff}
                disabled={isSkippingStaff}
                aria-label={t3(
                  language,
                  'Lewati dialog staf',
                  'Skip staff speech',
                  'スタッフの発話をスキップ'
                )}
                title={t3(
                  language,
                  'Lewati dialog staf',
                  'Skip staff speech',
                  'スタッフの発話をスキップ'
                )}
                className="pixel-btn !border-[#d4a359] bg-[#7c4d27] hover:bg-[#935c2f] disabled:opacity-50 disabled:cursor-not-allowed text-amber-100 px-2 py-1.5 text-[10px] sm:text-[11px] font-bold leading-none flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <SkipForward className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{t3(language, 'Lewati', 'Skip', 'スキップ')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                onSpeakStaff(
                  isJa ? stripFurigana(staffLine.ja) : activeStaffPrimary
                )
              }
              aria-label={t3(
                language,
                'Putar ulang audio staf',
                'Replay staff audio',
                'スタッフ音声を再生'
              )}
              title={t3(
                language,
                'Putar ulang audio staf',
                'Replay staff audio',
                'スタッフ音声を再生'
              )}
              className="pixel-btn bg-[#24322d] hover:bg-[#2f453e] text-emerald-200 p-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

