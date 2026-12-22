import React from 'react';
import { Award, RotateCcw, ArrowRight, Home } from 'lucide-react';
import { AppLanguage, ShiftStats, TOTAL_DAILY_SHIFTS } from '../types/game';
import { evaluateShiftPerformance } from '../game/rules';
import { FuriganaText } from './FuriganaText';
import {
  cleanEmbeddedJapaneseTerms,
  formatMistakeCategory,
  pickLocalizedPrimary,
  t3,
} from '../utils/i18n';

interface ShiftReportModalProps {
  language?: AppLanguage;
  stats: ShiftStats;
  totalDailyShifts?: number;
  showFurigana: boolean;
  showTranslation?: boolean;
  onRetryShift: () => void;
  onNextShift: () => void;
  onOpenDailyPath?: () => void;
  onBackToTitle: () => void;
}

export const ShiftReportModal: React.FC<ShiftReportModalProps> = ({
  language = 'id',
  stats,
  totalDailyShifts = TOTAL_DAILY_SHIFTS,
  showFurigana,
  showTranslation = false,
  onRetryShift,
  onNextShift,
  onOpenDailyPath,
  onBackToTitle,
}) => {
  const isId = language === 'id';
  const isJa = language === 'ja';
  const effectiveShowTranslation = !isId && showTranslation;
  const evalResult = evaluateShiftPerformance(stats);

  const rankColors: Record<string, string> = {
    S: 'text-amber-300 border-amber-400 bg-amber-950/80',
    A: 'text-emerald-300 border-emerald-400 bg-emerald-950/80',
    B: 'text-sky-300 border-sky-400 bg-sky-950/80',
    C: 'text-orange-300 border-orange-400 bg-orange-950/80',
    D: 'text-red-300 border-red-400 bg-red-950/80',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t3(
        language,
        'Laporan Evaluasi Akhir Shift',
        'End of Shift Performance Report',
        'シフト業務評価レポート'
      )}
      data-testid="shift-report-modal"
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-1.5 sm:p-3 md:p-6 overflow-hidden"
    >
      <div className="pixel-panel bg-[#241913] text-[#fef6e4] max-w-4xl w-full h-[94vh] md:h-auto max-h-[96vh] md:max-h-[92vh] p-2 sm:p-3.5 md:p-6 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between gap-2 md:gap-4 border-b-2 border-[#4a3525] pb-1.5 mb-1.5 md:pb-4 md:mb-5">
          <div className="min-w-0">
            <div className="font-pixel-header text-[8px] sm:text-[9px] md:text-xs text-amber-400 leading-none mb-0.5 md:mb-1">
              {t3(
                language,
                `SHIFT HARI ${stats.shiftDay} SELESAI`,
                `SHIFT DAY ${stats.shiftDay} COMPLETE`,
                `第${stats.shiftDay}日シフト完了`
              )}
            </div>
            <h2 className="text-xs sm:text-base md:text-2xl font-bold text-amber-100 leading-tight break-words">
              {t3(
                language,
                'Laporan Evaluasi Akhir Shift',
                'End-of-Shift Performance Report',
                '日報・シフト評価レポート'
              )}
            </h2>
            <p className="text-[9px] sm:text-[10px] md:text-xs text-amber-200/75 leading-tight mt-0.5">
              {t3(
                language,
                `Tamu Dilayani: ${stats.guestsServed}/${stats.totalGuests} · Skor Total: ${evalResult.overallScore}/100`,
                `Guests Served: ${stats.guestsServed}/${stats.totalGuests} · Overall Score: ${evalResult.overallScore}/100`,
                `対応お客様数：${stats.guestsServed}/${stats.totalGuests}名 · 総合スコア：${evalResult.overallScore}/100点`
              )}
            </p>
          </div>

          <div
            className={`shrink-0 border-2 md:border-4 px-2 py-0.5 sm:px-3 sm:py-1.5 md:px-5 md:py-3 text-center ${rankColors[evalResult.rank]}`}
          >
            <div className="text-[7px] sm:text-[9px] md:text-[10px] uppercase tracking-widest opacity-80 leading-none">
              {t3(language, 'PERINGKAT', 'RANK', '評価')}
            </div>
            <div className="font-pixel-header text-base sm:text-xl md:text-3xl mt-0.5 md:mt-1 leading-none">
              {evalResult.rank}
            </div>
          </div>
        </div>

        {/* 4 Breakdown Score Cards */}
        <div className="shrink-0 grid grid-cols-4 gap-1 sm:gap-2 md:gap-3 mb-1.5 md:mb-5">
          <div className="min-w-0 bg-[#1a130f] border-2 border-[#4a3525] px-1.5 py-1 sm:p-2 md:p-3">
            <div className="text-[7px] sm:text-[9px] md:text-[11px] text-amber-200/75 leading-[1.15] break-words">
              {t3(
                language,
                'Etika Pelayanan',
                'Hospitality Tone',
                '敬語・接客表現'
              )}
            </div>
            <div className="font-pixel-header text-[11px] sm:text-sm md:text-lg text-amber-300 mt-0.5 md:mt-1 leading-tight tabular-nums">
              {evalResult.keigoScore}%
            </div>
          </div>
          <div className="min-w-0 bg-[#1a130f] border-2 border-[#4a3525] px-1.5 py-1 sm:p-2 md:p-3">
            <div className="text-[7px] sm:text-[9px] md:text-[11px] text-amber-200/75 leading-[1.15] break-words">
              {t3(language, 'Akurasi PMS', 'PMS Accuracy', 'PMS端末精度')}
            </div>
            <div className="font-pixel-header text-[11px] sm:text-sm md:text-lg text-emerald-300 mt-0.5 md:mt-1 leading-tight tabular-nums">
              {evalResult.pmsScore}%
            </div>
          </div>
          <div className="min-w-0 bg-[#1a130f] border-2 border-[#4a3525] px-1.5 py-1 sm:p-2 md:p-3">
            <div className="text-[7px] sm:text-[9px] md:text-[11px] text-amber-200/75 leading-[1.15] break-words">
              {t3(
                language,
                'Kepuasan Tamu',
                'Guest Satisfaction',
                'お客様満足度'
              )}
            </div>
            <div className="font-pixel-header text-[11px] sm:text-sm md:text-lg text-sky-300 mt-0.5 md:mt-1 leading-tight tabular-nums">
              {evalResult.satisfactionScore}%
            </div>
          </div>
          <div className="min-w-0 bg-[#1a130f] border-2 border-[#4a3525] px-1.5 py-1 sm:p-2 md:p-3">
            <div className="text-[7px] sm:text-[9px] md:text-[11px] text-amber-200/75 leading-[1.15] break-words">
              {t3(
                language,
                'Kecepatan Layanan',
                'Service Speed',
                '対応スピード'
              )}
            </div>
            <div className="font-pixel-header text-[11px] sm:text-sm md:text-lg text-amber-100 mt-0.5 md:mt-1 leading-tight tabular-nums">
              {evalResult.speedScore}%
            </div>
          </div>
        </div>

        {/* Mistake & Correction Log + Key Phrases */}
        <div className="flex-1 min-h-0 grid grid-cols-2 gap-1.5 sm:gap-2.5 md:gap-4 mb-1.5 md:mb-5 overflow-hidden">
          {/* Mistake Log */}
          <div className="min-w-0 min-h-0 md:max-h-72 bg-[#1a130f] border-2 border-[#4a3525] p-1.5 sm:p-2.5 md:p-3.5 flex flex-col overflow-hidden">
            <h3 className="shrink-0 text-[10px] sm:text-xs md:text-sm font-bold text-red-300 mb-1 sm:mb-1.5 md:mb-2 leading-tight break-words">
              <span>
                {t3(
                  language,
                  `Catatan Koreksi (${stats.mistakes.length})`,
                  `Corrections & Notes (${stats.mistakes.length})`,
                  `指摘事項・改善ポイント（${stats.mistakes.length}件）`
                )}
              </span>
            </h3>
            {stats.mistakes.length === 0 ? (
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar text-[10px] sm:text-xs text-emerald-300 py-3 sm:py-6 text-center leading-snug break-words">
                {t3(
                  language,
                  'Luar biasa! Tidak ada kesalahan bahasa maupun prosedur PMS pada shift ini.',
                  'Outstanding! Zero language or PMS procedure mistakes this shift.',
                  '素晴らしい対応です！このシフトでの敬語・PMS手順のミスはありませんでした。'
                )}
              </div>
            ) : (
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar space-y-1.5 sm:space-y-2.5 pr-0.5">
                {stats.mistakes.map((m) => {
                  const recPrimary = pickLocalizedPrimary(
                    language,
                    m.recommendedJa,
                    m.recommendedEn,
                    m.recommendedId,
                    '',
                    m.recommendedPlayId
                  );
                  const explanationPrimary = pickLocalizedPrimary(
                    language,
                    m.explanationJa ||
                      '適切な敬語表現またはPMS手順をご確認のうえ対応してください。',
                    m.explanationEn ||
                      cleanEmbeddedJapaneseTerms(m.explanationId, 'en') ||
                      'Please use polite hotel English and follow standard front-desk SOP.',
                    m.explanationId ||
                      'Silakan gunakan etika perhotelan yang sopan dan ikuti prosedur standar resepsionis.',
                    'Silakan gunakan etika perhotelan yang sopan dan ikuti prosedur standar resepsionis.',
                    m.explanationPlayId
                  );
                  return (
                    <div
                      key={m.id}
                      className="bg-[#281818] border border-red-900/70 p-1.5 sm:p-2.5 text-[9px] sm:text-[11px] md:text-xs space-y-0.5 sm:space-y-1 leading-snug break-words"
                    >
                      <div className="flex items-start justify-between gap-1 text-red-300 font-bold">
                        <span className="min-w-0 break-words">
                          {m.guestName} ·{' '}
                          {formatMistakeCategory(m.category, language)}
                        </span>
                        <span className="tabular-nums shrink-0">{m.reputationPenalty}%</span>
                      </div>
                      <p
                        className={`text-amber-100/85 break-words ${
                          isJa && showFurigana ? 'leading-[1.85]' : ''
                        }`}
                      >
                        {isJa ? (
                          <FuriganaText
                            text={explanationPrimary}
                            showFurigana={showFurigana}
                          />
                        ) : (
                          explanationPrimary
                        )}
                      </p>
                      {effectiveShowTranslation && m.explanationId && (
                        <p className="text-amber-200/75 text-[9px] sm:text-[11px] break-words">
                          {cleanEmbeddedJapaneseTerms(m.explanationId, language)}
                        </p>
                      )}
                      {isJa ? (
                        m.recommendedJa && (
                          <div
                            className={`text-emerald-300 pt-0.5 sm:pt-1 border-t border-red-950 break-words ${
                              showFurigana ? 'leading-[1.85]' : ''
                            }`}
                          >
                            <FuriganaText
                              text={m.recommendedJa}
                              showFurigana={showFurigana}
                            />
                          </div>
                        )
                      ) : (
                        recPrimary && (
                          <div className="text-emerald-300 pt-0.5 sm:pt-1 border-t border-red-950 break-words">
                            {recPrimary}
                          </div>
                        )
                      )}
                      {effectiveShowTranslation && m.recommendedId && (
                        <div className="text-amber-200/80 break-words">
                          {cleanEmbeddedJapaneseTerms(m.recommendedId, language)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Key Phrases Learned */}
          <div className="min-w-0 min-h-0 md:max-h-72 bg-[#1a130f] border-2 border-[#4a3525] p-1.5 sm:p-2.5 md:p-3.5 flex flex-col overflow-hidden">
            <h3 className="shrink-0 text-[10px] sm:text-xs md:text-sm font-bold text-amber-300 mb-1 sm:mb-1.5 md:mb-2 flex items-center gap-1 md:gap-2 leading-tight">
              <Award className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
              <span className="min-w-0 break-words">
                {t3(
                  language,
                  'Ungkapan Penting yang Dipelajari',
                  'Key Phrases Practiced',
                  '今回学んだ重要表現'
                )}
              </span>
            </h3>
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar space-y-1.5 sm:space-y-2.5 pr-0.5">
              {stats.learnedPhrases.map((phrase, idx) => {
                const phrasePrimary = pickLocalizedPrimary(
                  language,
                  phrase.phraseJa,
                  phrase.phraseEn,
                  phrase.phraseId,
                  t3(
                    language,
                    'Ungkapan Perhotelan',
                    'Hospitality Phrase',
                    '接客表現'
                  ),
                  phrase.phrasePlayId
                );
                const contextPrimary = pickLocalizedPrimary(
                  language,
                  phrase.contextJa || '',
                  phrase.contextEn ||
                    cleanEmbeddedJapaneseTerms(phrase.contextId, 'en'),
                  phrase.contextId || '',
                  '',
                  phrase.contextPlayId
                );
                return (
                  <div
                    key={idx}
                    className="bg-[#261c15] border border-[#4a3525] p-1.5 sm:p-2.5 text-[9px] sm:text-[11px] md:text-xs space-y-0.5 sm:space-y-1 leading-snug break-words"
                  >
                    <div
                      className={`text-[10px] sm:text-xs md:text-sm text-amber-100 break-words ${
                        isJa && showFurigana
                          ? 'leading-[1.85]'
                          : 'leading-snug sm:leading-relaxed'
                      }`}
                    >
                      {isJa ? (
                        <FuriganaText
                          text={phrase.phraseJa}
                          showFurigana={showFurigana}
                        />
                      ) : (
                        <span>{phrasePrimary}</span>
                      )}
                    </div>
                    {effectiveShowTranslation && phrase.phraseId && (
                      <div className="text-amber-200/90 font-bold break-words">
                        {cleanEmbeddedJapaneseTerms(phrase.phraseId, language)}
                      </div>
                    )}
                    {contextPrimary && (
                      <div className="text-[9px] sm:text-[11px] text-amber-200/70 break-words">
                        {t3(
                          language,
                          `Konteks: ${contextPrimary}`,
                          `Context: ${contextPrimary}`,
                          `場面：${contextPrimary}`
                        )}
                      </div>
                    )}
                    {effectiveShowTranslation && phrase.contextId && (
                      <div className="text-[9px] sm:text-[11px] text-amber-200/60 break-words">
                        {cleanEmbeddedJapaneseTerms(phrase.contextId, language)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="shrink-0 flex flex-nowrap md:flex-wrap items-center justify-between gap-1 sm:gap-2 md:gap-3 pt-1.5 md:pt-3 border-t-2 border-[#4a3525]">
          <button
            type="button"
            onClick={onBackToTitle}
            className="pixel-btn bg-[#33261f] text-amber-100 px-1.5 py-1 md:px-4 md:py-2.5 text-[9px] sm:text-[10px] md:text-xs leading-none flex items-center gap-1 md:gap-2 whitespace-nowrap shrink-0"
          >
            <Home className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
            <span>{t3(language, 'Lobi Utama', 'Main Lobby', 'ロビーへ戻る')}</span>
          </button>

          <div className="flex flex-nowrap md:flex-wrap items-center gap-1 sm:gap-2 md:gap-3 min-w-0">
            <button
              type="button"
              onClick={onRetryShift}
              className="pixel-btn bg-[#433025] text-amber-100 px-1.5 py-1 md:px-4 md:py-2.5 text-[9px] sm:text-[10px] md:text-xs leading-none flex items-center gap-1 md:gap-2 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
              <span>
                {t3(language, 'Ulangi Shift', 'Retry Shift', '同じシフトを再挑戦')}
              </span>
            </button>

            {stats.shiftDay < totalDailyShifts ? (
              <button
                type="button"
                data-start="true"
                data-testid="report-next-shift"
                onClick={onNextShift}
                className="pixel-btn bg-emerald-700 text-emerald-50 px-2 py-1 md:px-5 md:py-2.5 text-[9px] sm:text-[10px] md:text-xs leading-none font-bold flex items-center gap-1 md:gap-2 whitespace-nowrap shrink-0"
              >
                <span>
                  {t3(
                    language,
                    `Shift Berikutnya (Hari ${stats.shiftDay + 1})`,
                    `Next Shift (Day ${stats.shiftDay + 1})`,
                    `次のシフトへ（第${stats.shiftDay + 1}日）`
                  )}
                </span>
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                data-start="true"
                data-testid="report-daily-path"
                onClick={onOpenDailyPath ?? onBackToTitle}
                className="pixel-btn bg-emerald-700 text-emerald-50 px-2 py-1 md:px-5 md:py-2.5 text-[9px] sm:text-[10px] md:text-xs leading-none font-bold flex items-center gap-1 md:gap-2 whitespace-nowrap shrink-0"
              >
                <span>
                  {t3(
                    language,
                    'Jalur Harian (1–12)',
                    'Daily Path (1–12)',
                    'シフト一覧（1〜12）'
                  )}
                </span>
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
