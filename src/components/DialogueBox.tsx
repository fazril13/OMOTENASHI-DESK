import React from 'react';
import { Volume2, Monitor, ArrowRight } from 'lucide-react';
import { AppLanguage, DialogueChoice, ScenarioStep } from '../types/game';
import { FuriganaText } from './FuriganaText';
import { stripFurigana } from '../utils/furigana';
import { cleanEmbeddedJapaneseTerms, pickLocalizedPrimary, t3 } from '../utils/i18n';

interface DialogueBoxProps {
  language?: AppLanguage;
  guestName: string;
  guestNameRuby?: string;
  step: ScenarioStep;
  reactionReply?: { ja: string; en?: string; id: string; playId?: string } | null;
  isSequencingDialogue?: boolean;
  showFurigana: boolean;
  showTranslation: boolean;
  ttsEnabled: boolean;
  onSpeakGuest: (plainText: string) => void;
  onSpeakStaff?: (plainText: string) => void;
  onSelectChoice: (choice: DialogueChoice) => void;
  onContinueAfterReply: () => void;
  onOpenPms: () => void;
  pmsCompletedCount: number;
  pmsTotalRequired: number;
  onFinishPmsStep: () => void;
}

const CHOICE_LETTERS = ['A', 'B', 'C'];

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  language = 'id',
  guestName,
  guestNameRuby,
  step,
  reactionReply,
  isSequencingDialogue = false,
  showFurigana,
  showTranslation,
  ttsEnabled,
  onSpeakGuest,
  onSelectChoice,
  onContinueAfterReply,
  onOpenPms,
  pmsCompletedCount,
  pmsTotalRequired,
  onFinishPmsStep,
}) => {
  const isJa = language === 'ja';
  const isId = language === 'id';
  const activeJa = reactionReply ? reactionReply.ja : step.guestLineJa;
  const activeEn = reactionReply ? reactionReply.en : step.guestLineEn;
  const activePlayId = reactionReply ? reactionReply.playId : step.guestLinePlayId;
  const activeId = cleanEmbeddedJapaneseTerms(
    reactionReply ? reactionReply.id : step.guestLineId,
    language
  );
  const activePrimary = pickLocalizedPrimary(
    language,
    activeJa,
    activeEn,
    activeId,
    t3(
      language,
      'Tamu sedang menunggu di meja resepsionis.',
      'Guest is waiting at the front desk.',
      'お客様がお待ちです。'
    ),
    activePlayId
  );
  const isSilentWait = Boolean(step.guestWaitingCueOnly && !reactionReply);
  const allPmsDone =
    step.waitFor === 'pms' && pmsCompletedCount >= pmsTotalRequired;

  const statusText = t3(
    language,
    isSequencingDialogue
      ? 'Staf sedang berbicara...'
      : reactionReply
        ? 'Balasan Tamu'
        : isSilentWait
          ? 'Menunggu Staf'
          : step.waitFor === 'dialogue'
            ? 'Menunggu Respons'
            : 'Menunggu Aksi PMS',
    isSequencingDialogue
      ? 'Listening to Staff...'
      : reactionReply
        ? 'Guest Reply'
        : isSilentWait
          ? 'Waiting for Staff'
          : step.waitFor === 'dialogue'
            ? 'Awaiting Response'
            : 'Awaiting PMS Action',
    isSequencingDialogue
      ? 'スタッフ発話中...'
      : reactionReply
        ? 'お客様の返答'
        : isSilentWait
          ? 'ご案内待ち'
          : step.waitFor === 'dialogue'
            ? '返答待ち'
            : 'PMS操作待ち'
  );

  const choiceHeading = t3(
    language,
    step.stepRole === 'calculation'
      ? 'Pilih Penjelasan Tarif:'
      : step.stepRole === 'closing'
        ? 'Pilih Serah Terima & Penutup:'
        : 'Pilih Respons Resepsionis:',
    step.stepRole === 'calculation'
      ? 'Select Billing Explanation:'
      : step.stepRole === 'closing'
        ? 'Select Handover & Closing:'
        : 'Select Front Desk Response:',
    step.stepRole === 'calculation'
      ? '料金説明の対応を選択：'
      : step.stepRole === 'closing'
        ? 'お渡し・お見送りの言葉を選択：'
        : 'フロント対応を選択：'
  );

  return (
    <section
      aria-label={t3(
        language,
        'Dialog Tamu dan Tindakan Resepsionis',
        'Guest Dialogue and Front Desk Actions',
        'お客様との対話とフロント対応'
      )}
      className="relative z-50 w-full h-full min-h-0 bg-[#1a110c] border-t-4 border-[#23140b] px-2 py-1.5 sm:px-3 md:portrait:px-4 md:portrait:py-2.5 lg:px-4 lg:py-3 overflow-hidden"
    >
      {/* Subtle lower mahogany counter backdrop continuing seamlessly from the stage above */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/aistudio/Resepsionist_Background_7c764ddf.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-bottom opacity-45 [image-rendering:pixelated]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#170f0a]/60 via-[#140d09]/72 to-[#100a07]/85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto h-full min-h-0 grid grid-cols-1 content-start landscape:content-stretch landscape:grid-cols-12 md:content-stretch md:grid-cols-12 gap-1.5 landscape:gap-2 md:portrait:gap-3 lg:gap-3 items-stretch landscape:h-[164px] md:portrait:h-[252px] lg:h-[284px] lg:landscape:h-[284px]">
        {/* Left: Guest Line Box */}
        <div className="landscape:col-span-5 md:col-span-5 pixel-panel bg-[#221712]/94 p-2 md:portrait:p-3 lg:p-3.5 flex flex-col justify-between gap-1 md:portrait:gap-2 lg:gap-2 min-h-0">
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="flex items-center justify-between gap-1.5 lg:gap-2 mb-1 pb-1 md:portrait:mb-2 md:portrait:pb-1.5 lg:mb-2 lg:pb-1.5 border-b border-[#4a3525] shrink-0">
              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0 min-w-0 leading-tight">
                <span
                  className={`text-xs lg:text-sm font-bold text-amber-300 ${
                    isJa ? 'font-pixel-jp' : ''
                  }`}
                >
                  {isJa && guestNameRuby ? (
                    <FuriganaText text={guestNameRuby} showFurigana={showFurigana} />
                  ) : (
                    guestName
                  )}
                </span>
                <span className="text-[10px] lg:text-xs text-amber-200/75 whitespace-nowrap">
                  · {statusText}
                </span>
              </div>

              {!isSilentWait && (
                <button
                  type="button"
                  onClick={() =>
                    onSpeakGuest(isJa ? stripFurigana(activeJa) : activePrimary)
                  }
                  aria-label={t3(
                    language,
                    'Dengarkan dialog tamu',
                    'Listen to guest dialogue',
                    'お客様の音声を聴く'
                  )}
                  className={`pixel-btn px-2 py-1 lg:px-2.5 text-[11px] lg:text-xs flex items-center gap-1 lg:gap-1.5 whitespace-nowrap shrink-0 ${
                    ttsEnabled
                      ? 'bg-emerald-800 text-emerald-50'
                      : 'bg-[#3b2b20] text-amber-200/80'
                  }`}
                >
                  <Volume2 className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                  <span>{t3(language, 'Dengar', 'Listen', '聴く')}</span>
                </button>
              )}
            </div>

            <div className="flex-1 min-h-0 max-h-[72px] sm:max-h-[80px] landscape:max-h-none md:portrait:max-h-none lg:max-h-none overflow-y-auto no-scrollbar pr-1">
              {isSilentWait ? (
                <div
                  data-testid="guest-silent-waiting-cue"
                  className="py-1 space-y-1"
                >
                  <p className="text-xs leading-[1.38] md:portrait:text-sm lg:text-base lg:leading-relaxed text-amber-200/85 italic">
                    {isJa ? (
                      <FuriganaText text={activeJa} showFurigana={showFurigana} />
                    ) : (
                      <span>{activePrimary}</span>
                    )}
                  </p>
                  {!isId && showTranslation && (
                    <p className="pt-1 border-t border-[#423023] text-[11px] lg:text-sm text-amber-200/75 leading-snug">
                      {activeId}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-1 md:portrait:space-y-1.5 lg:space-y-2">
                  <p
                    className={`text-[12px] md:portrait:text-base md:landscape:text-[12.5px] lg:text-lg lg:landscape:text-lg text-[#fef6e4] tracking-wide ${
                      isJa && showFurigana
                        ? 'leading-[1.9] md:portrait:leading-[1.95] lg:leading-[2]'
                        : 'leading-[1.38] md:portrait:leading-relaxed md:landscape:leading-[1.38] lg:leading-relaxed'
                    }`}
                  >
                    {isJa ? (
                      <FuriganaText text={activeJa} showFurigana={showFurigana} />
                    ) : (
                      <span>{activePrimary}</span>
                    )}
                  </p>

                  {!isId && showTranslation && (
                    <p className="pt-1 md:portrait:pt-1.5 lg:pt-2 border-t border-[#423023] text-[10.5px] md:portrait:text-xs lg:text-sm text-amber-200/90 leading-snug">
                      {activeId}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Player Response Choices OR Guest Reply Continue OR PMS Action Trigger */}
        <div className="landscape:col-span-7 md:col-span-7 pixel-panel bg-[#1d140f]/94 p-2 md:portrait:p-3 lg:p-3.5 flex flex-col min-h-0">
          {isSequencingDialogue ? (
            <div className="flex flex-col items-start justify-center h-full gap-2 py-4">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {t3(
                    language,
                    'Staf resepsionis sedang berbicara...',
                    'Front desk staff is speaking...',
                    'フロントスタッフがご案内中...'
                  )}
                </span>
              </div>
              <p className="text-xs text-amber-100/75">
                {t3(
                  language,
                  'Tamu akan merespons secara otomatis setelah staf selesai berbicara.',
                  'The guest will respond automatically once the staff finishes speaking.',
                  'スタッフの案内が終わると、お客様が続けて返答します。'
                )}
              </p>
            </div>
          ) : reactionReply ? (
            <div className="flex flex-col items-start justify-between h-full gap-3 py-1">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    {t3(language, 'Tamu Merespons', 'Guest Replied', 'お客様が返答しました')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
                  {t3(
                    language,
                    'Tamu telah menanggapi jawaban Anda. Klik tombol di bawah untuk melanjutkan.',
                    'The guest has acknowledged your response. Click below to continue.',
                    'お客様からの返答がありました。次の対応へ進みましょう。'
                  )}
                </p>
              </div>
              <button
                type="button"
                data-testid="btn-continue-reply"
                onClick={onContinueAfterReply}
                className="pixel-btn bg-amber-600 hover:bg-amber-500 text-amber-50 px-5 py-3 text-sm font-bold flex items-center gap-2 self-end shadow-md transition-transform active:scale-95"
              >
                <span>{t3(language, 'Lanjutkan', 'Continue', '次へ進む')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : step.waitFor === 'dialogue' && step.choices ? (
            <div className="flex flex-col h-full min-h-0">
              <div className="text-[10.5px] md:portrait:text-xs lg:text-xs text-amber-300/90 mb-1 md:portrait:mb-1.5 lg:mb-1.5 flex items-center justify-between gap-2 shrink-0 leading-tight">
                <span>{choiceHeading}</span>
              </div>
              <div className="flex-1 min-h-0 max-h-[128px] sm:max-h-[140px] landscape:max-h-none md:portrait:max-h-none lg:max-h-none overflow-y-auto no-scrollbar pr-0.5 space-y-1 md:portrait:space-y-1.5 lg:space-y-1.5">
                {step.choices.map((choice, idx) => {
                  const letter = CHOICE_LETTERS[idx] || String(idx + 1);
                  const choicePrimary = pickLocalizedPrimary(
                    language,
                    choice.textJa,
                    choice.textEn,
                    choice.textId,
                    t3(language, 'Respons resepsionis', 'Front desk response', 'フロント対応'),
                    choice.textPlayId
                  );
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      data-testid={`choice-btn-${idx}`}
                      data-choice-id={choice.id}
                      disabled={isSequencingDialogue}
                      onClick={() => onSelectChoice(choice)}
                      className="w-full min-h-[44px] md:portrait:min-h-[50px] lg:min-h-[50px] pixel-btn text-left bg-[#33241c] hover:bg-[#433025] disabled:opacity-60 text-[#fef6e4] px-2 py-1 md:portrait:px-3 md:portrait:py-2 lg:px-3 lg:py-2 flex flex-col justify-center gap-0.5 md:portrait:gap-1 lg:gap-1 shrink-0"
                    >
                      <div
                        className={`text-[11.5px] md:portrait:text-sm md:landscape:text-xs lg:text-sm lg:landscape:text-sm flex items-start gap-1.5 md:portrait:gap-2 lg:gap-2 ${
                          isJa && showFurigana
                            ? 'leading-[1.85] md:portrait:leading-[1.9] lg:leading-[1.95]'
                            : 'leading-[1.32] md:portrait:leading-normal md:landscape:leading-[1.32] lg:leading-relaxed'
                        }`}
                      >
                        <span className="font-pixel-header text-[9px] md:portrait:text-[10px] lg:text-[10px] leading-[1.32] md:portrait:leading-normal lg:leading-normal text-amber-400 pt-0.5 md:portrait:pt-0 lg:mt-1 shrink-0">
                          {letter}.
                        </span>
                        <span
                          className={`min-w-0 flex-1 break-words ${
                            isJa ? '' : 'line-clamp-2'
                          }`}
                        >
                          {isJa ? (
                            <FuriganaText
                              text={choice.textJa}
                              showFurigana={showFurigana}
                            />
                          ) : (
                            <span>{choicePrimary}</span>
                          )}
                        </span>
                      </div>
                      {!isId && showTranslation && (
                        <div className="text-[10px] md:portrait:text-xs lg:text-xs leading-snug text-amber-200/80 pl-4 md:portrait:pl-5 lg:pl-5">
                          {cleanEmbeddedJapaneseTerms(choice.textId, language)}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between h-full gap-3 py-1">
              <div>
                <p className="text-sm text-emerald-300 font-bold mb-1">
                  {t3(
                    language,
                    `Aksi PMS Diperlukan (${pmsCompletedCount}/${pmsTotalRequired} selesai)`,
                    `PMS Action Required (${pmsCompletedCount}/${pmsTotalRequired} done)`,
                    `ホテルPMS操作が必要です（${pmsCompletedCount}/${pmsTotalRequired} 完了）`
                  )}
                </p>
                <p className="text-xs text-amber-100/80 leading-relaxed">
                  {t3(
                    language,
                    'Klik tombol di bawah untuk membuka terminal PMS dan menyelesaikan verifikasi ID, pemilihan kamar, atau pembayaran.',
                    'Click the button below to open the PMS terminal and complete check-in, ID verification, room assignment, or billing.',
                    '下のボタンからPMS端末を開き、予約確認・本人確認・客室割当・精算などの手続きを行ってください。'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  data-testid="btn-open-pms"
                  onClick={onOpenPms}
                  className="pixel-btn bg-emerald-700 text-emerald-50 px-4 py-2.5 text-sm font-bold flex items-center gap-2"
                >
                  <Monitor className="w-4 h-4" />
                  <span>
                    {t3(language, 'Buka Terminal PMS', 'Open PMS Terminal', 'PMS端末を開く')}
                  </span>
                </button>

                {allPmsDone && (
                  <button
                    type="button"
                    data-testid="btn-finish-pms"
                    onClick={onFinishPmsStep}
                    className="pixel-btn bg-amber-600 text-amber-50 px-4 py-2.5 text-sm font-bold flex items-center gap-2"
                  >
                    <span>
                      {t3(language, 'Selesai & Lanjut', 'Done & Continue', '操作完了 · 次へ')}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
