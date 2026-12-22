import React from 'react';
import { AlertCircle, Volume2, X } from 'lucide-react';
import { AppLanguage, FeedbackPopupData } from '../types/game';
import { FuriganaText } from './FuriganaText';
import { stripFurigana } from '../utils/furigana';
import {
  cleanEmbeddedJapaneseTerms,
  formatMistakeCategory,
  pickLocalizedPrimary,
  t3,
} from '../utils/i18n';

interface FeedbackToastProps {
  language?: AppLanguage;
  feedback: FeedbackPopupData;
  showFurigana: boolean;
  showTranslation?: boolean;
  onSpeakStaff: (plainText: string) => void;
  onDismiss: () => void;
}

export const FeedbackToast: React.FC<FeedbackToastProps> = ({
  language = 'id',
  feedback,
  showFurigana,
  showTranslation = false,
  onSpeakStaff,
  onDismiss,
}) => {
  const isId = language === 'id';
  const isJa = language === 'ja';
  const effectiveShowTranslation = !isId && showTranslation;

  const recommendedPrimary = pickLocalizedPrimary(
    language,
    feedback.recommendedJa,
    feedback.recommendedEn,
    feedback.recommendedId,
    '',
    feedback.recommendedPlayId
  );

  const explanationPrimary = pickLocalizedPrimary(
    language,
    feedback.explanationJa ||
      '丁寧な敬語表現およびホテルの標準手順（SOP）に沿ってご対応ください。',
    feedback.explanationEn ||
      cleanEmbeddedJapaneseTerms(feedback.explanationId, 'en') ||
      'Please use polite hotel English and follow standard front-desk SOP.',
    feedback.explanationId ||
      'Gunakan bahasa perhotelan yang sopan dan ikuti prosedur standar resepsionis (SOP).',
    'Gunakan bahasa perhotelan yang sopan dan ikuti prosedur standar resepsionis (SOP).',
    feedback.explanationPlayId
  );

  return (
    <aside
      role="status"
      aria-live="polite"
      data-testid="feedback-toast"
      className="w-72 sm:w-80 pixel-panel bg-[#2d1616]/95 border-red-500 text-amber-50 p-3 shadow-xl pointer-events-auto max-h-[190px] overflow-y-auto"
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 text-red-300 font-bold text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>
            {t3(
              language,
              `${formatMistakeCategory(feedback.category, 'id')} · Rep ${feedback.reputationPenalty}%`,
              `${formatMistakeCategory(feedback.category, 'en')} · Rep ${feedback.reputationPenalty}%`,
              `${formatMistakeCategory(feedback.category, 'ja')}の指摘 · 評価 ${feedback.reputationPenalty}%`
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t3(
            language,
            'Tutup masukan',
            'Dismiss feedback',
            'フィードバックを閉じる'
          )}
          className="text-amber-200/70 hover:text-white p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p
        className={`text-xs text-amber-100 mb-1.5 ${
          isJa && showFurigana ? 'leading-[1.9]' : 'leading-relaxed'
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

      {effectiveShowTranslation && feedback.explanationId && (
        <p className="text-[11px] text-amber-200/80 leading-relaxed mb-2">
          {cleanEmbeddedJapaneseTerms(feedback.explanationId, language)}
        </p>
      )}

      {(feedback.recommendedJa ||
        feedback.recommendedEn ||
        feedback.recommendedId ||
        feedback.recommendedPlayId) && (
        <div className="bg-[#1b0e0e] border border-red-900/70 p-2 text-xs space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-emerald-300 font-bold">
              {t3(
                language,
                'Saran Ucapan & Tindakan:',
                'Recommended:',
                '推奨される表現・対応：'
              )}
            </span>
            {(isJa ? feedback.recommendedJa : recommendedPrimary) && (
              <button
                type="button"
                onClick={() =>
                  onSpeakStaff(
                    isJa
                      ? stripFurigana(feedback.recommendedJa!)
                      : recommendedPrimary
                  )
                }
                aria-label={t3(
                  language,
                  'Dengarkan saran kalimat',
                  'Listen to recommended phrase',
                  '推奨表現を聴く'
                )}
                className="pixel-btn bg-emerald-800 hover:bg-emerald-700 text-emerald-50 px-2 py-0.5 text-[11px] flex items-center gap-1"
              >
                <Volume2 className="w-3 h-3" />
                <span>{t3(language, 'Dengar', 'Listen', '聴く')}</span>
              </button>
            )}
          </div>
          {isJa ? (
            feedback.recommendedJa && (
              <div
                className={`text-sm text-amber-100 ${
                  showFurigana ? 'leading-[1.9]' : 'leading-relaxed'
                }`}
              >
                <FuriganaText
                  text={feedback.recommendedJa}
                  showFurigana={showFurigana}
                />
              </div>
            )
          ) : (
            recommendedPrimary && (
              <div className="text-sm text-amber-100 leading-relaxed">
                {recommendedPrimary}
              </div>
            )
          )}
          {effectiveShowTranslation && feedback.recommendedId && (
            <div className="text-amber-200/85 pt-1 border-t border-red-950/60">
              {cleanEmbeddedJapaneseTerms(feedback.recommendedId, language)}
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
