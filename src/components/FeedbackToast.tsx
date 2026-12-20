import React from 'react';
import { AlertCircle, Volume2, X } from 'lucide-react';
import { AppLanguage, FeedbackPopupData } from '../types/game';
import { FuriganaText } from './FuriganaText';
import { stripFurigana } from '../utils/furigana';
import {
  cleanEmbeddedJapaneseTerms,
  formatMistakeCategory,
  pickLocalizedPrimary,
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
  language = 'ja',
  feedback,
  showFurigana,
  showTranslation = false,
  onSpeakStaff,
  onDismiss,
}) => {
  const isEn = language === 'en';
  const recommendedPrimary = pickLocalizedPrimary(
    language,
    feedback.recommendedJa,
    feedback.recommendedEn,
    feedback.recommendedId,
    ''
  );
  const explanationPrimary = isEn
    ? feedback.explanationEn ||
      cleanEmbeddedJapaneseTerms(feedback.explanationId, 'en') ||
      'Please use polite hotel English and follow standard front-desk SOP.'
    : feedback.explanationJa ||
      '丁寧な敬語表現およびホテルの標準手順（SOP）に沿ってご対応ください。';

  return (
    <aside
      role="status"
      aria-live="polite"
      data-testid="feedback-toast"
      className="w-72 sm:w-80 pixel-panel bg-[#2d1616]/95 border-red-500 text-amber-50 p-3 shadow-xl pointer-events-auto max-h-[140px] overflow-y-auto"
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 text-red-300 font-bold text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>
            {isEn
              ? `${formatMistakeCategory(feedback.category, 'en')} · Rep ${feedback.reputationPenalty}%`
              : `${formatMistakeCategory(feedback.category, 'ja')}の指摘 · 評価 ${feedback.reputationPenalty}%`}
          </span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={isEn ? 'Dismiss feedback' : 'フィードバックを閉じる'}
          className="text-amber-200/70 hover:text-white p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-amber-100 leading-relaxed mb-1.5">
        {explanationPrimary}
      </p>

      {showTranslation && feedback.explanationId && (
        <p className="text-[11px] text-amber-200/80 leading-relaxed mb-2">
          {cleanEmbeddedJapaneseTerms(feedback.explanationId, language)}
        </p>
      )}

      {(feedback.recommendedJa || feedback.recommendedEn || feedback.recommendedId) && (
        <div className="bg-[#1b0e0e] border border-red-900/70 p-2 text-xs space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-emerald-300 font-bold">
              {isEn ? 'Recommended:' : '推奨される表現・対応：'}
            </span>
            {(isEn ? recommendedPrimary : feedback.recommendedJa) && (
              <button
                type="button"
                onClick={() =>
                  onSpeakStaff(
                    isEn
                      ? recommendedPrimary
                      : stripFurigana(feedback.recommendedJa!)
                  )
                }
                aria-label={
                  isEn ? 'Listen to recommended phrase' : '推奨表現を聴く'
                }
                className="pixel-btn bg-emerald-800 hover:bg-emerald-700 text-emerald-50 px-2 py-0.5 text-[11px] flex items-center gap-1"
              >
                <Volume2 className="w-3 h-3" />
                <span>{isEn ? 'Listen' : '聴く'}</span>
              </button>
            )}
          </div>
          {isEn ? (
            recommendedPrimary && (
              <div className="text-sm text-amber-100 leading-relaxed">
                {recommendedPrimary}
              </div>
            )
          ) : (
            feedback.recommendedJa && (
              <div className="text-sm text-amber-100 leading-relaxed">
                <FuriganaText
                  text={feedback.recommendedJa}
                  showFurigana={showFurigana}
                />
              </div>
            )
          )}
          {showTranslation && feedback.recommendedId && (
            <div className="text-amber-200/85 pt-1 border-t border-red-950/60">
              {cleanEmbeddedJapaneseTerms(feedback.recommendedId, language)}
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
